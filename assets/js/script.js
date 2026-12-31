$(function () {
  // FAQ Accordion
  var $questions = $(".accordion h6");
  var $answers = $(".accordion p");

  $questions.first().addClass("active");
  $answers.not(":first").hide();

  $questions.on("click", function () {
    var $current = $(this);
    var $answer = $current.next("p");

    if ($current.hasClass("active")) {
      $current.removeClass("active");
      $answer.slideUp(250);
    } else {
      $questions.removeClass("active");
      $answers.slideUp(250);
      $current.addClass("active");
      $answer.slideDown(250);
    }
  });

  // Mobile Menu Toggle
  var $toggle = $(".menu-toggle");
  var $menu = $(".menu");

  $toggle.on("click", function () {
    var isOpen = $menu.toggleClass("open").hasClass("open");
    $toggle.attr("aria-expanded", isOpen ? "true" : "false");
    $toggle.find("i").toggleClass("fa-bars", !isOpen).toggleClass("fa-times", isOpen);
  });

  $menu.find("a").on("click", function () {
    if ($menu.hasClass("open")) {
      $menu.removeClass("open");
      $toggle.attr("aria-expanded", "false");
      $toggle.find("i").addClass("fa-bars").removeClass("fa-times");
    }
  });

  // Footer Newsletter Form
  $(".newsletter-form").on("submit", function (e) {
    e.preventDefault();
    var $form = $(this);
    var $email = $form.find("input[type='email']");
    if ($.trim($email.val())) {
      $email.val("");
      $form.siblings(".form-feedback").fadeIn(200);
    }
  });

  // Contact Form
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var $form = $(this);
    $form.trigger("reset");
    $("#contactFeedback").fadeIn(200);
  });
});
