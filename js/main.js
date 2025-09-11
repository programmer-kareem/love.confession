$(document).ready(function() {
    // process bar
    setTimeout(function() {
        firstQuestion();
        $('.spinner').fadeOut();
        $('#preloader').delay(350).fadeOut('slow');
        $('body').delay(350).css({
            'overflow': 'visible'
        });
    }, 600);
})
let tick = new Audio('sound/tick.mp3');

function init() {
    document.getElementById('titleWeb').innerHTML = CONFIG.titleWeb
    $('#title').text(CONFIG.title)
    $('#desc').text(CONFIG.desc)
    $('#yes').text(CONFIG.btnYes)
    $('#no').text(CONFIG.btnNo)
    
    /** var xYes = (0.9 * $(window).width() - $('#yes').width() - $('#no').width()) / 2;
     var xNo = xYes + $('#yes').width() + 0.1 * $(window).width();
     var y = 0.75 * $(window).height();
     $('#yes').css("left", xYes);
     $('#yes').css("top", y);

     $('#no').css("left", xNo);
     $('#no').css("top", y);**/
}
let bgSong = document.querySelector("#firstBgSong");

function firstQuestion() {
    $('.content').hide();
    Swal.fire({
        title: CONFIG.introTitle,
        text: CONFIG.introDesc,
        background: '#fff url("img/introBgImage.jpg") center/contain',
        imageAlt: 'Custom image',
        width: '73vw',
        confirmButtonText: CONFIG.btnIntro
    }).then(function() {
        $('.content').show(200);
        
        bgSong.play();
    })
}
let duck = new Audio('sound/duck.mp3');
// switch button position
function switchButton() {
    switching = true;
    
    duck.play();
    // swap positions
    var leftNo = $('#no').css("left");
    var topNO = $('#no').css("top");
    var leftY = $('#yes').css("left");
    var topY = $('#yes').css("top");
    $('#no').css({ "left": leftY, "top": topY });
    $('#yes').css({ "left": leftNo, "top": topNO });
    setTimeout(() => switching = false, 100);
}
// move random button position
let swish = new Audio('sound/Swish1.mp3');

function moveButton() {
    
    swish.play();
    var container = $('.content');
    var x = Math.random() * (container.width() - $('#no').width());
    var y = Math.random() * (container.height() - $('#no').height());
    $('#no').css("left", x + 'px');
    $('#no').css("top", y + 'px');
}

init()
var n = 0;
let switching = false;
$('#no').mousemove(function() {
    /* if (Math.random() < 0.5 || n == 1)
         switchButton();
     else*/
    moveButton();
    emoSongPlayer()
    n++;
});
let emoSong = new Audio('sound/emotional.mp3');

function emoSongPlayer() {
    bgSong.pause();
    emoSong.play();
    emoSong.onended = () => {
        bgSong.play();
    };
    $('#no').text('Oops! Wrong button 😜');
}

$('#no').click(() => {
    // if (screen.width >= 900) {
    switchButton();
    emoSongPlayer()
    // }
});

// generate text in input
function textGenerate() {
    var n = "";
    var text = " " + CONFIG.reply;
    var a = Array.from(text);
    var textVal = $('#txtReason').val() ? $('#txtReason').val() : "";
    var count = textVal.length;
    
    if (count >= text.length) {
        $('#txtReason').val(text); // final text dikh raha rahe
        $('#txtReason').prop('disabled', true); // disable so no more typing
        return;
    }
    
    for (let i = 1; i <= count; i++) {
        n = n + a[i];
    }
    $('#txtReason').val(n);
    setTimeout("textGenerate()", 1);
}

// show popup
$('#yes').click(function() {
    if (switching) return;
    
    tick.play();
    Swal.fire({
        title: CONFIG.question,
        html: true,
        width: 900,
        padding: '3em',
        html: "<input type='text' class='form-control' id='txtReason' onmousemove=textGenerate()  placeholder='Whyyy'>",
        background: '#fff url("img/introBgImage.jpg") center/cover',
        imageAlt: 'Custom image',
        customClass: {
            popup: 'swal3-popup',
            confirmButton: 'swal3-confirm',
        },
        confirmButtonColor: '#E4B1A1',
        confirmButtonText: CONFIG.btnReply
    }).then((result) => {
        if (result.value) {
            Swal.fire({
                width: 900,
                confirmButtonText: CONFIG.btnAccept,
                background: '#fff url("img/introBgImage.jpg") center/cover',
                imageAlt: 'Custom image',
                customClass: {
                    popup: 'swal4-popup'
                },
                title: CONFIG.mess,
                text: CONFIG.messDesc,
                onClose: () => {
                    $('.content').load('more.html');
                    bgSong.pause()
                    let secondBgSong = document.querySelector("#secondBgSong")
                    secondBgSong.play()
                }
            })
        }
    })
})