# Extracted Form Logic Summary

Generated: 2025-12-23T11:37:55.077Z

## Authorised_Individual_Principal_Rep_Form

- Steps: 13
- Steps with JavaScript: 11

| # | Step Name | Target Entity | Has JS |
|---|-----------|---------------|--------|
| 1 | 0.1 Application Guidelines​ | dfsa_authorisedindividualprincipalrepform | ✅ |
| 2 | 0.2 DIFC Disclosure​ | dfsa_authorisedindividualprincipalrepform | ✅ |
| 3 | 0.3 Application Requestor | dfsa_authorisedindividualprincipalrepform | ✅ |
| 4 | 1.1 Applicant Information | dfsa_authorisedindividualprincipalrepform | ✅ |
| 5 | 2.1 Career History | dfsa_authorisedindividualprincipalrepform | ✅ |
| 6 | 2.1 Career History | dfsa_authorisedindividualprincipalrepform | ✅ |
| 7 | 2.2 Applicant Qualifications | dfsa_authorisedindividualprincipalrepform | ✅ |
| 8 | 2.3 Other Holdings | dfsa_authorisedindividualprincipalrepform | ✅ |
| 9 | 2.4 Fit and Proper | dfsa_authorisedindividualprincipalrepform | ✅ |
| 10 | 3.1 Declaration | dfsa_authorisedindividualprincipalrepform | ✅ |
| 11 | Conditional page | dfsa_authorisedindividualprincipalrepform | ❌ |
| 12 | Redirect no Confirm | dfsa_authorisedindividualprincipalrepform | ✅ |
| 13 | Redirect page | dfsa_authorisedindividualprincipalrepform | ❌ |

### JavaScript Code

#### 0.1 Application Guidelines​

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(0/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 0.2 DIFC Disclosure​

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(1/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 0.3 Application Requestor

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(2/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 1.1 Applicant Information

```javascript
$(document).ready(function() {
    
  $("table[data-name='career_history_matrix_1']").before("<div class='description desc-custom'><p><b>Please complete the information below using details provided in the principal passport used by the candidate.</b></p><p><ul><li>Senior Executive Officers, Compliance Officers, Money Laundering Reporting Officers and Principal Representatives must be UAE resident.  Please see GEN Rule 7.5.2 and REP Rule 4.2.2(1) for Principal Representatives.</li><li>The 'Name' field should be inputted exactly as shown in the principal passport.</li><li>'Other names' are those you may use/have used in the past i.e. pre marriage that are not shown in the principal passport.</li></ul></p></div>");

  var tableSection = $("fieldset[aria-label='Please complete the information below using details provided in the principal passport used by the candidate. ']");
  $("table[data-name='Information_about_the_candidate']").after(tableSection);

  var fieldsetSection = $("fieldset[aria-label=' Please complete the table below for the citizenships held by the candidate:']");
  $(tableSection).after(fieldsetSection);


});

$(document).ready(function () {
    onChangeEventQ10();
$('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').on("change", onChangeEventQ10);
});
 
function onChangeEventQ10() {
    var varChangeQ10 = $('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').find("input[type='radio']:checked").val();
    if (varChangeQ10 == 1) {
       $('#dfsa_aiprf_iac_pleaseselectcadidatefromthelist').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_pleaseselectcadidatefromthelist').parent().parent().hide();
 
    } 
};

$(document).ready(function() {
    $("table[data-name='title_general_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage active'><span>General Information</span><br><span class='stepnumber'>(0/1 steps completed)</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});


$(document).ready(function () {
    onChangeEventQ11();
$('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').on("change", onChangeEventQ11);
});
 
function onChangeEventQ11() {
    var varChangeQ11 = $('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').find("input[type='radio']:checked").val();
    if (varChangeQ11 == 1) {
       $('#dfsa_aiprf_iac_pleaseselectcandidateup').parent().parent().show();
       $('#dfsa_aiprf_iac_pleaseselectcandidateup_label').parent().parent().show();

    }
    else {
       $('#dfsa_aiprf_iac_pleaseselectcandidateup').parent().parent().hide();
       $('#dfsa_aiprf_iac_pleaseselectcandidateup_label').parent().parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ15();
$('#dfsa_aiprf_iac_hasthecandidateeverusedother').on("change", onChangeEventQ15);
});
 
function onChangeEventQ15() {
    var varChangeQ15 = $('#dfsa_aiprf_iac_hasthecandidateeverusedother').find("input[type='radio']:checked").val();
    if (varChangeQ15 == 1) {
       $('#dfsa_aiprf_iac_stateothernames').parent().parent().show();
       $('#dfsa_aiprf_iac_datenamechanged').parent().parent().show();
       $('#dfsa_aiprf_iac_reasonforchangeofname').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_stateothernames').parent().parent().hide();
       $('#dfsa_aiprf_iac_datenamechanged').parent().parent().hide();
       $('#dfsa_aiprf_iac_reasonforchangeofname').parent().parent().hide();
 
    } 
};

/*
$(document).ready(function () {
    onChangeEventQ19();
$('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').on("change", onChangeEventQ19);
});
 
function onChangeEventQ19() {
    var varChangeQ19 = $('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').find("input[type='radio']:checked").val();
    if (varChangeQ19 == 1) {
       $('#dfsa_aiprf_iac_buildingnamenumberpa').parent().parent().show();
       $('#dfsa_aiprf_iac_streetnamepa').parent().parent().show();
       $('#dfsa_aiprf_iac_districtpa').parent().parent().show();
       $('#dfsa_aiprf_iac_citypa').parent().parent().show();
       $('#dfsa_aiprf_iac_postcodepoboxpa').parent().parent().show();
       $('#dfsa_countrypa').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_buildingnamenumberpa').parent().parent().hide();
       $('#dfsa_aiprf_iac_streetnamepa').parent().parent().hide();
       $('#dfsa_aiprf_iac_districtpa').parent().parent().hide();
       $('#dfsa_aiprf_iac_citypa').parent().parent().hide();
       $('#dfsa_aiprf_iac_postcodepoboxpa').parent().parent().hide();
       $('#dfsa_countrypa').parent().parent().hide();
 
    } 
};
*/

$(document).ready(function () {
    onChangeEventQ18();
$('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').on("change", onChangeEventQ18);
});
 
function onChangeEventQ18() {
    var varChangeQ18 = $('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').find("input[type='radio']:checked").val();
    if (varChangeQ18 == 0) {
       $('#dfsa_aiprf_iac_fhlbuildingnamenumber').parent().parent().show();
       $('#dfsa_aiprf_iac_fhlstreetname').parent().parent().show();
       $('#dfsa_aiprf_iac_fhldistrict').parent().parent().show();
	   $('#dfsa_aiprf_iac_fhlcity').parent().parent().show();
	   $('#dfsa_aiprf_iac_fhlpostcodepobox').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_fhlbuildingnamenumber').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhlstreetname').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhldistrict').parent().parent().hide();
	   $('#dfsa_aiprf_iac_fhlcity').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhlpostcodepobox').parent().parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ27();
$('#dfsa_aiprf_iac_doesthecandidateholdor').on("change", onChangeEventQ27);
});
 
function onChangeEventQ27() {
    var varChangeQ27 = $('#dfsa_aiprf_iac_doesthecandidateholdor').find("input[type='radio']:checked").val();
    if (varChangeQ27 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ22();
    $('#dfsa_aiprf_iac_pleaseselectthelicensedfunction').on("change", onChangeEventQ22);
});
 
function onChangeEventQ22() {
    var varChangeQ22 = $('#dfsa_aiprf_iac_pleaseselectthelicensedfunction').val();
    
    // Logique pour afficher ou masquer Q23
    if (varChangeQ22 === "356960003") {
       $('#dfsa_aiprf_iac_anameasitappearsinprincipal, #dfsa_aiprf_iac_bnameasitappearsinprincipal, #dfsa_aiprf_iac_cnameasitappearsinprincipal').parent().parent().show(); // Q23
    } else {
       $('#dfsa_aiprf_iac_anameasitappearsinprincipal, #dfsa_aiprf_iac_bnameasitappearsinprincipal, #dfsa_aiprf_iac_cnameasitappearsinprincipal').parent().parent().hide(); // Q23
    }
    
    // Logique pour afficher ou masquer Q24
    if (!varChangeQ22 || varChangeQ22 === "356960003") {
       $('#dfsa_aiprf_iac_seniorexecutiveofficermlf, #dfsa_aiprf_iac_financeofficermlf, #dfsa_aiprf_iac_moneylaunderingreportingofficer, #dfsa_aiprf_iac_complianceofficermlf, #dfsa_aiprf_iac_nomandatoryfunctionmlf').parent().parent().hide(); // Q24
    } else {
       $('#dfsa_aiprf_iac_seniorexecutiveofficermlf, #dfsa_aiprf_iac_financeofficermlf, #dfsa_aiprf_iac_moneylaunderingreportingofficer, #dfsa_aiprf_iac_complianceofficermlf, #dfsa_aiprf_iac_nomandatoryfunctionmlf').parent().parent().show(); // Q24
    }
    
    // Logique pour afficher ou masquer Q25
    if (varChangeQ22 === "356960000" || varChangeQ22 === "356960001") {
       $('#dfsa_aiprf_iac_willthecandidatebeanexecutive').parent().parent().show(); // Q25
    } else {
       $('#dfsa_aiprf_iac_willthecandidatebeanexecutive').parent().parent().hide(); // Q25
    }
};

$(document).ready(function () {
    onChangeEventQ27();
$('#dfsa_aiprf_iac_doesthecandidateholdor').on("change", onChangeEventQ27);
});
 
function onChangeEventQ27() {
    var varChangeQ27 = $('#dfsa_aiprf_iac_doesthecandidateholdor').find("input[type='radio']:checked").val();
    if (varChangeQ27 == 1) {
       $('#dfsa_aiprf_iac_regulator').parent().parent().show();
       $('#dfsa_aiprf_iac_datestarted').parent().parent().show();
       $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_regulator').parent().parent().hide();
       $('#dfsa_aiprf_iac_datestarted').parent().parent().hide();
       $("table[data-name='career_history_matrix']").parent().hide();
 
    } 
};
```

#### 2.1 Career History

```javascript
$(document).ready(function() {
    
  $("table[data-name='career_history_matrix']").before("<div class='description desc-custom'><p><b>Please provide full details of the candidate's career activities covering the last ten years, starting with the candidate’s current or most recent activity.</b><br>The full ten year period must be detailed.  Any gaps in activity of more than one month must be included and relevant details provided e.g. career break, unemployment, etc.</p></div>");

});

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(0/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");


const dfsa_aiprf_ch_curriculumvitae_input_file = document.getElementById('dfsa_aiprf_ch_curriculumvitae_input_file');
 // Set the desired file types for the accept attribute

dfsa_aiprf_ch_curriculumvitae_input_file.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (!file) {
    return; // No file selected
  }

  const allowedExtensions = [
    'jpg',
    'jpeg',
    'png',
    'gif',
    'mp4',
    'mov',
    'wmv',
    'doc',
    'docx',
    'xls',
    'txt',
    'xlsx',
    'pdf'
  ];

  const extension = file.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
      event.preventDefault();
    alert('Invalid file type! Please select only images, videos, documents, xls, or pdf files.');
    event.target.value = null;
     dfsa_aiprf_ch_curriculumvitae_input_file.value = null;
   const   dfsa_aiprf_ch_curriculumvitae_delete_button = document.getElementById('dfsa_aiprf_ch_curriculumvitae_delete_button');

     
     deleteFile( dfsa_aiprf_ch_curriculumvitae_delete_button , 'dfsa_aiprf_ch_curriculumvitae');
    // Clear file selection
    return;
  }

  // Process the valid file (e.g., upload to server)
});
const dfsa_aiprf_ch_jobdescription_input_file = document.getElementById('dfsa_aiprf_ch_jobdescription_input_file');
 // Set the desired file types for the accept attribute

dfsa_aiprf_ch_jobdescription_input_file.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (!file) {
    return; // No file selected
  }

  const allowedExtensions = [
    'jpg',
    'jpeg',
    'png',
    'gif',
    'mp4',
    'mov',
    'wmv',
    'doc',
    'docx',
    'xls',
    'txt',
    'xlsx',
    'pdf'
  ];

  const extension = file.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
      event.preventDefault();
    alert('Invalid file type! Please select only images, videos, documents, xls, or pdf files.');
    event.target.value = null;
     dfsa_aiprf_ch_jobdescription_input_file.value = null;
   const   dfsa_aiprf_ch_jobdescription_delete_button = document.getElementById('dfsa_aiprf_ch_jobdescription_delete_button');

     
     deleteFile( dfsa_aiprf_ch_jobdescription_delete_button , 'dfsa_aiprf_ch_jobdescription');
    // Clear file selection
    return;
  }

  // Process the valid file (e.g., upload to server)
});








});
```

#### 2.1 Career History

```javascript
$(document).ready(function() {
    
  $("table[data-name='career_history_matrix']").before("<div class='description desc-custom'><p>Please provide full details of the candidate's career activities covering the last ten years. The full ten-year period must be detailed. Any gaps in activity of more than one month must be included, and relevant details provided (e.g., career break, unemployment, etc.).</p><p>Please start with the candidate's current or most recent activity.</p><p>Once the table below has been completed, please complete the follow on questions.</p></div>");

});

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(0/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.2 Applicant Qualifications

```javascript
$(document).ready(function() {
$("table[data-name='career_history_matrix']").before("<div class='description desc-custom' id='edu_pro_int'><p><b>Please complete the table below</b></p></div>");

var fieldsetSection = $("fieldset[aria-label='Q93 Please complete the table below']");
$("table[data-name='higher_education']").after(fieldsetSection);
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_2']").before("<div class='description desc-custom' id='edu_pro_int'><p><b>Please complete the table below</b></p></div>");

var fieldsetSection = $("fieldset[aria-label='Q96 Please complete the table below']");
$("table[data-name='professional_qualification']").after(fieldsetSection);
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_3']").before("<div class='description desc-custom' id='edu_pro_int'><p><b>Please complete the table below</b></p></div>");

var fieldsetSection = $("fieldset[aria-label='Q99 Please complete the table below']");
$("table[data-name='other_qualifications']").after(fieldsetSection);
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_4']").before("<div class='description desc-custom' id='edu_pro_int'><p><b>Please complete the table below</b></p></div>");

var fieldsetSection = $("fieldset[aria-label='Q102 Please complete the table below']");
$("table[data-name='current_professional_memberships']").after(fieldsetSection);
});

$(document).ready(function () {
    onChangeEventQ92();
$('#dfsa_aiprf_epqe_doesthecandidatehaveanyhighere').on("change", onChangeEventQ92);
});
 
function onChangeEventQ92() {
    var varChangeQ92 = $('#dfsa_aiprf_epqe_doesthecandidatehaveanyhighere').find("input[type='radio']:checked").val();
    if (varChangeQ92 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ95();
$('#dfsa_aiprf_epqe_professionalqualifications').on("change", onChangeEventQ95);
});
 
function onChangeEventQ95() {
    var varChangeQ95 = $('#dfsa_aiprf_epqe_professionalqualifications').find("input[type='radio']:checked").val();
    if (varChangeQ95 == 1) {
      $("table[data-name='career_history_matrix_2']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_2']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ98();
$('#dfsa_aiprf_epqe_otherrelevantqualifications').on("change", onChangeEventQ98);
});
 
function onChangeEventQ98() {
    var varChangeQ98 = $('#dfsa_aiprf_epqe_otherrelevantqualifications').find("input[type='radio']:checked").val();
    if (varChangeQ98 == 1) {
      $("table[data-name='career_history_matrix_3']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_3']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ101();
$('#dfsa_aiprf_epqe_currentprofessionalmembership').on("change", onChangeEventQ101);
});
 
function onChangeEventQ101() {
    var varChangeQ101 = $('#dfsa_aiprf_epqe_currentprofessionalmembership').find("input[type='radio']:checked").val();
    if (varChangeQ101 == 1) {
      $("table[data-name='career_history_matrix_4']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_4']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ104();
    $('#dfsa_aiprf_epqe_hasthecandidatepreviouslyworke').on("change", onChangeEventQ104);
});
 
function onChangeEventQ104() {
    var varChangeQ104 = $('#dfsa_aiprf_epqe_hasthecandidatepreviouslyworke').find("input[type='radio']:checked").val();
    if (varChangeQ104 == 1) {
        $('#dfsa_aiprf_epqe_overviewofdifcexperience').parent().parent().show();
        $('#dfsa_aiprf_epqe_howthecandidatewillobtainrelev').parent().parent().hide(); // Hide Q105
    } else {
        $('#dfsa_aiprf_epqe_overviewofdifcexperience').parent().parent().hide();
        $('#dfsa_aiprf_epqe_howthecandidatewillobtainrelev').parent().parent().show(); // Show Q105
    }
}

$(document).ready(function () {
    onChangeEventQ107();
    $('#dfsa_aiprf_epqe_hasthecandidatepreviouslywork').on("change", onChangeEventQ107);
});
 
function onChangeEventQ107() {
    var varChangeQ107 = $('#dfsa_aiprf_epqe_hasthecandidatepreviouslywork').find("input[type='radio']:checked").val();
    if (varChangeQ107 == 1) {
        $('#dfsa_aiprf_epqe_yearsexperiencedoesthecandidat').parent().parent().show();
        $('#dfsa_aiprf_epqe_candidateobtaintherelevant').parent().parent().hide(); // Hide Q108
    } else {
        $('#dfsa_aiprf_epqe_yearsexperiencedoesthecandidat').parent().parent().hide();
        $('#dfsa_aiprf_epqe_candidateobtaintherelevant').parent().parent().show(); // Show Q108
    }
}

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(1/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.3 Other Holdings

```javascript
$(document).ready(function() {
$("table[data-name='career_history_matrix']").before("<div class='description desc-custom' id='edu_pro_int'><p><b>Please complete the table below</b></p></div>");

var fieldsetSection = $("fieldset[aria-label=' Please complete the table below:']");
$("table[data-name='other_positions']").after(fieldsetSection);
});

$(document).ready(function () {
    onChangeEventQ116();
$('#dfsa_aiprf_oh_doesthecandidatecurrentlyhold').on("change", onChangeEventQ116);
});
 
function onChangeEventQ116() {
    var varChangeQ116 = $('#dfsa_aiprf_oh_doesthecandidatecurrentlyhold').find("input[type='radio']:checked").val();
    if (varChangeQ116 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(2/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.4 Fit and Proper

```javascript
$(document).ready(function() {

$("table[data-name='please_upload_any_relevant']").before("<div class='description desc-custom'><p><b>Please upload any relevant supporting documents to any disclosures made above</b></p></div>");

});

$(document).ready(function () {
    onChangeEventQ119();
$('#dfsa_aiprf_fpq_hasthecandidateever').on("change", onChangeEventQ119);
});
 
function onChangeEventQ119() {
    var varChangeQ119 = $('#dfsa_aiprf_fpq_hasthecandidateever').find("input[type='radio']:checked").val();
    if (varChangeQ119 == 1) {
       $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ120();
$('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').on("change", onChangeEventQ120);
});
 
function onChangeEventQ120() {
    var varChangeQ120 = $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').find("input[type='radio']:checked").val();
    if (varChangeQ120 == 1) {
       $('#dfsa_aiprf_fpq_pleaseprovideadetailedexplce').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_pleaseprovideadetailedexplce').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ122();
$('#dfsa_aiprf_fpq_beenthesubjectofdisciplinary').on("change", onChangeEventQ122);
});
 
function onChangeEventQ122() {
    var varChangeQ122 = $('#dfsa_aiprf_fpq_beenthesubjectofdisciplinary').find("input[type='radio']:checked").val();
    if (varChangeQ122 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce02').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce02').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ124();
$('#dfsa_aiprf_fpq_contravenedanyprovisionoffina').on("change", onChangeEventQ124);
});
 
function onChangeEventQ124() {
    var varChangeQ124 = $('#dfsa_aiprf_fpq_contravenedanyprovisionoffina').find("input[type='radio']:checked").val();
    if (varChangeQ124 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce03').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce03').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ126();
$('#dfsa_aiprf_fpq_beenrefusedorrestrictedtheright').on("change", onChangeEventQ126);
});
 
function onChangeEventQ126() {
    var varChangeQ126 = $('#dfsa_aiprf_fpq_beenrefusedorrestrictedtheright').find("input[type='radio']:checked").val();
    if (varChangeQ126 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce04').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce04').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ128();
$('#dfsa_aiprf_fpq_beendismissedorrequestedtoresig').on("change", onChangeEventQ128);
});
 
function onChangeEventQ128() {
    var varChangeQ128 = $('#dfsa_aiprf_fpq_beendismissedorrequestedtoresig').find("input[type='radio']:checked").val();
    if (varChangeQ128 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce05').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce05').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ130();
$('#dfsa_aiprf_fpq_beenconcernedwiththemanagement').on("change", onChangeEventQ130);
});
 
function onChangeEventQ130() {
    var varChangeQ130 = $('#dfsa_aiprf_fpq_beenconcernedwiththemanagement').find("input[type='radio']:checked").val();
    if (varChangeQ130 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce06').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce06').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ132();
$('#dfsa_aiprf_fpq_beenthesubjectofanadversefind').on("change", onChangeEventQ132);
});
 
function onChangeEventQ132() {
    var varChangeQ132 = $('#dfsa_aiprf_fpq_beenthesubjectofanadversefind').find("input[type='radio']:checked").val();
    if (varChangeQ132 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce07').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce07').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ134();
$('#dfsa_aiprf_fpq_beenthesubjectanadversefind').on("change", onChangeEventQ134);
});
 
function onChangeEventQ134() {
    var varChangeQ134 = $('#dfsa_aiprf_fpq_beenthesubjectanadversefind').find("input[type='radio']:checked").val();
    if (varChangeQ134 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce08').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce08').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ136();
$('#dfsa_aiprf_fpq_beenthesubjectofanorderof').on("change", onChangeEventQ136);
});
 
function onChangeEventQ136() {
    var varChangeQ136 = $('#dfsa_aiprf_fpq_beenthesubjectofanorderof').find("input[type='radio']:checked").val();
    if (varChangeQ136 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce09').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce09').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ138();
$('#dfsa_aiprf_fpq_beenadirectororconcernedin').on("change", onChangeEventQ138);
});
 
function onChangeEventQ138() {
    var varChangeQ138 = $('#dfsa_aiprf_fpq_beenadirectororconcernedin').find("input[type='radio']:checked").val();
    if (varChangeQ138 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce10').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce10').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ140();
$('#dfsa_aiprf_fpq_beenapartnerorconcernedinthe').on("change", onChangeEventQ140);
});
 
function onChangeEventQ140() {
    var varChangeQ140 = $('#dfsa_aiprf_fpq_beenapartnerorconcernedinthe').find("input[type='radio']:checked").val();
    if (varChangeQ140 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce11').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce11').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ142();
$('#dfsa_aiprf_fpq_beenthesubjectofacomplaintin').on("change", onChangeEventQ142);
});
 
function onChangeEventQ142() {
    var varChangeQ142 = $('#dfsa_aiprf_fpq_beenthesubjectofacomplaintin').find("input[type='radio']:checked").val();
    if (varChangeQ142 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce12').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce12').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ144();
$('#dfsa_aiprf_fpq_beencensureddisciplinedcriticis').on("change", onChangeEventQ144);
});
 
function onChangeEventQ144() {
    var varChangeQ144 = $('#dfsa_aiprf_fpq_beencensureddisciplinedcriticis').find("input[type='radio']:checked").val();
    if (varChangeQ144 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce13').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce13').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ146();
$('#dfsa_aiprf_fpq_receivedawarningwhetherpubli').on("change", onChangeEventQ146);
});
 
function onChangeEventQ146() {
    var varChangeQ146 = $('#dfsa_aiprf_fpq_receivedawarningwhetherpubli').find("input[type='radio']:checked").val();
    if (varChangeQ146 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce14').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce14').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ148();
$('#dfsa_aiprf_fpq_thesubjectofanycriminal').on("change", onChangeEventQ148);
});
 
function onChangeEventQ148() {
    var varChangeQ148 = $('#dfsa_aiprf_fpq_thesubjectofanycriminal').find("input[type='radio']:checked").val();
    if (varChangeQ148 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc01').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc01').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ150();
$('#dfsa_aiprf_fpq_thesubjectofanyproceedings').on("change", onChangeEventQ150);
});
 
function onChangeEventQ150() {
    var varChangeQ150 = $('#dfsa_aiprf_fpq_thesubjectofanyproceedings').find("input[type='radio']:checked").val();
    if (varChangeQ150 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc02').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc02').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ152();
$('#dfsa_aiprf_fpq_apartytoanycivilproceeding').on("change", onChangeEventQ152);
});
 
function onChangeEventQ152() {
    var varChangeQ152 = $('#dfsa_aiprf_fpq_apartytoanycivilproceeding').find("input[type='radio']:checked").val();
    if (varChangeQ152 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc03').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc03').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ154();
$('#dfsa_aiprf_fpq_thesubjectofanyinvestigation').on("change", onChangeEventQ154);
});
 
function onChangeEventQ154() {
    var varChangeQ154 = $('#dfsa_aiprf_fpq_thesubjectofanyinvestigation').find("input[type='radio']:checked").val();
    if (varChangeQ154 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc04').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc04').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ156();
$('#dfsa_aiprf_fpq_isthereanyotherinformation').on("change", onChangeEventQ156);
});
 
function onChangeEventQ156() {
    var varChangeQ156 = $('#dfsa_aiprf_fpq_isthereanyotherinformation').find("input[type='radio']:checked").val();
    if (varChangeQ156 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc05').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc05').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(3/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 3.1 Declaration

```javascript
$(document).ready(function() {
$("table[data-name='declaration_by_the_candidate']").before("<div class='description desc-custom' id='outsourcing_int'><p>Declaration by the candidate:</p></div>");
 if (window.location.search.indexOf('submitted') !== -1) {
         $("#EntityFormView :input").prop("disabled", true);
         $("button").hide();
        }
});

$(document).ready(function () {
    onChangeEventQ164();
$('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').on("change", onChangeEventQ164);
});
 
function onChangeEventQ164() {
    var varChangeQ164 = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').find("input[type='radio']:checked").val();
    if (varChangeQ164 == 1) {
      $("table[data-name='upload_a_file']").parent().show();
    }
    else {
       $("table[data-name='upload_a_file']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ167();
    $('#dfsa__aiprf_fpq_pleaseselectthebasisof').on("change", onChangeEventQ167);
});
 
function onChangeEventQ167() {
    var varChangeQ167 = $('#dfsa__aiprf_fpq_pleaseselectthebasisof').val();
    if (varChangeQ167 == "356960004") {
       $('#dfsa_aiprf_d_pleaseprovidedetailsdaf').parent().parent().show();
    } else {
       $('#dfsa_aiprf_d_pleaseprovidedetailsdaf').parent().parent().hide();
    }
};

$(document).ready(function () {
    onChangeEventQ171();
$('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').on("change", onChangeEventQ171);
});
 
function onChangeEventQ171() {
    var varChangeQ171 = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').find("input[type='radio']:checked").val();
    if (varChangeQ171 == 1) {
      $("table[data-name='upload_a_file_candidate']").parent().show();
    }
    else {
       $("table[data-name='upload_a_file_candidate']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_other_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage'><span>Specific Information</span><br><span class='stepnumber'>(4/4 steps completed)</span></li><li class='stage active'><span>Other Information</span><br><span class='stepnumber'>(0/1 steps completed)</span></li></ol></div>");

    const dfsa_aiprf_d_uploadafiilecandidate_input_file = document.getElementById('dfsa_aiprf_d_uploadafiilecandidate_input_file');
 // Set the desired file types for the accept attribute

dfsa_aiprf_d_uploadafiilecandidate_input_file.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (!file) {
    return; // No file selected
  }

  const allowedExtensions = [
    'jpg',
    'jpeg',
    'png',
    'gif',
    'mp4',
    'mov',
    'wmv',
    'doc',
    'docx',
    'xls',
    'txt',
    'xlsx',
    'pdf'
  ];

  const extension = file.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
      event.preventDefault();
    alert('Invalid file type! Please select only images, videos, documents, xls, or pdf files.');
    event.target.value = null;
    dfsa_aiprf_d_uploadafiilecandidate_input_file.value = null;
   const  dfsa_aiprf_d_uploadafiilecandidate_delete_button = document.getElementById('dfsa_aiprf_d_uploadafiilecandidate_delete_button');

     
     deleteFile( dfsa_aiprf_d_uploadafiilecandidate_delete_button , 'dfsa_aiprf_d_uploadafiilecandidate');
    // Clear file selection
    return;
  }

  // Process the valid file (e.g., upload to server)
});

const dfsa_aiprf_d_uploadafilecandidated_input_file = document.getElementById('dfsa_aiprf_d_uploadafilecandidated_input_file');
 // Set the desired file types for the accept attribute

dfsa_aiprf_d_uploadafilecandidated_input_file.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (!file) {
    return; // No file selected
  }

  const allowedExtensions = [
    'jpg',
    'jpeg',
    'png',
    'gif',
    'mp4',
    'mov',
    'wmv',
    'doc',
    'docx',
    'xls',
    'txt',
    'xlsx',
    'pdf'
  ];

  const extension = file.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
      event.preventDefault();
    alert('Invalid file type! Please select only images, videos, documents, xls, or pdf files.');
    event.target.value = null;
    dfsa_aiprf_d_uploadafilecandidated_input_file.value = null;
   const  dfsa_aiprf_d_uploadafilecandidated_delete_button = document.getElementById('dfsa_aiprf_d_uploadafilecandidated_delete_button');

     
     deleteFile( dfsa_aiprf_d_uploadafilecandidated_delete_button , 'dfsa_aiprf_d_uploadafilecandidated');
    // Clear file selection
    return;
  }

  // Process the valid file (e.g., upload to server)
});



 // Handle button visibility based on user type
    // var button = $("#NextButton"); // Select button element with ID "NextButton"
    // var baseUrl = window.location.origin + "/_api/contacts({{user.id}})";
    // // debugger;
    // // Hide button initially
    // button.hide();
  
    // // Use $.getJSON for simpler JSON retrieval
    // $.getJSON(baseUrl)
    //   .done(function(response) {
    //     if (response.dfsa_usertype && response.dfsa_usertype === 356960000) {
    //       // User type matches, keep button hidden
    //       return;
    //     }
  
    //     // User type doesn't match, show the button
    //     button.show();
    //   })
    //   .fail(function(error) {
    //     console.error("Error fetching data:", error);
    //   });
  });

$(document).ready(function () {
    onChangeEvent1();
    $('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').on("change", onChangeEvent1);
});

function onChangeEvent1() {
    var varChange = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').find("input[type='radio']:checked").val();
    if (varChange == 1) {
       $("table[data-name='upload_file_section_1']").parent().show();
    } else {
       $("table[data-name='upload_file_section_1']").parent().hide();
    }
};

$(document).ready(function () {
    onChangeEvent2();
    $('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').on("change", onChangeEvent2);
});

function onChangeEvent2() {
    var varChange = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').find("input[type='radio']:checked").val();
    if (varChange == 1) {
       $("table[data-name='upload_file_2']").parent().show();
    } else {
       $("table[data-name='upload_file_2']").parent().hide();
    }
};

// Download button
$(document).ready(function () {
  $('.actions .col-md-6').append(
    '<div role="group" class="btn-group entity-action-button" style="margin-left: 20px;"><button type="button" class="btn button pdf-btn" style="background-color: #a29061; border-color: #a29061; color: #fff;"><i class="fa fa-download" aria-hidden="true"></i> Download PDF</button></div>'
  );

  // You can add cursor: not-allowed; to both rules below if you don't want user to submit
  $('<style>')
    .prop('type', 'text/css')
    .html(
      `
    .pdf-btn {
      background-color: #a29061 !important;
      border-color: #a29061 !important;
      color: #fff !important;
    }
    .pdf-btn:hover, .pdf-btn:focus, .pdf-btn:active {
      background-color: #bf2e1a !important;
      border-color: #bf2e1a !important;
      color: #fff !important;
    }
  `
    )
    .appendTo('head');
});
```

#### Redirect no Confirm

```javascript
$(document).ready(function() { 
    $("table[data-name='please_contact_the_dfsa']").before("<div class='description' id='close_form_1'><p style='color:#BF2E1A; font-weight:600'>Please contact the DFSA using the Supervised Form Contact Form. Do not continue with this form.</p></div>");
    $("table[data-name='close_form']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Close Form</span><br><span class='stepnumber close'>(0 step)</span></li></ol></div>");
});

```

## Authorised_Individual_Principal_Rep_Form-Edit

- Steps: 12
- Steps with JavaScript: 8

| # | Step Name | Target Entity | Has JS |
|---|-----------|---------------|--------|
| 1 | 0.1 Application Guidelines​ | dfsa_authorisedindividualprincipalrepform | ✅ |
| 2 | 0.2 DIFC Disclosure​ | dfsa_authorisedindividualprincipalrepform | ✅ |
| 3 | 0.3 Application Requestor | dfsa_authorisedindividualprincipalrepform | ✅ |
| 4 | 1.1 Applicant Information | dfsa_authorisedindividualprincipalrepform | ✅ |
| 5 | 2.2 Education and Professional Qualifications | dfsa_authorisedindividualprincipalrepform | ✅ |
| 6 | 2.3 Other Holdings | dfsa_authorisedindividualprincipalrepform | ✅ |
| 7 | 2.4 Fit and Proper | dfsa_authorisedindividualprincipalrepform | ✅ |
| 8 | 3.1 Declaration | dfsa_authorisedindividualprincipalrepform | ✅ |
| 9 | Close Form | dfsa_authorisedindividualprincipalrepform | ❌ |
| 10 | Conditional page | dfsa_authorisedindividualprincipalrepform | ❌ |
| 11 | Conditional page | dfsa_authorisedindividualprincipalrepform | ❌ |
| 12 | Redirect page | dfsa_authorisedindividualprincipalrepform | ❌ |

### JavaScript Code

#### 0.1 Application Guidelines​

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(0/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 0.2 DIFC Disclosure​

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(1/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 0.3 Application Requestor

```javascript
$(document).ready(function() {
    $("table[data-name='title_introduction']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage active'><span>Introduction</span><br><span class='stepnumber'>(2/3 steps completed)</span></li><li class='stage'><span>General Information</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 1.1 Applicant Information

```javascript
$(document).ready(function () {
    onChangeEventQ10();
$('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').on("change", onChangeEventQ10);
});
 
function onChangeEventQ10() {
    var varChangeQ10 = $('#dfsa_aiprf_iac_hasthecandidatepreviouslyheld').find("input[type='radio']:checked").val();
    if (varChangeQ10 == 1) {
       $('#dfsa_aiprf_iac_pleaseselectcadidatefromthelist').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_pleaseselectcadidatefromthelist').parent().parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ15();
$('#dfsa_aiprf_iac_hasthecandidateeverusedother').on("change", onChangeEventQ15);
});
 
function onChangeEventQ15() {
    var varChangeQ15 = $('#dfsa_aiprf_iac_hasthecandidateeverusedother').find("input[type='radio']:checked").val();
    if (varChangeQ15 == 1) {
       $('#dfsa_aiprf_iac_stateothernames').parent().parent().show();
       $('#dfsa_aiprf_iac_datenamechanged').parent().parent().show();
       $('#dfsa_aiprf_iac_reasonforchangeofname').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_stateothernames').parent().parent().hide();
       $('#dfsa_aiprf_iac_datenamechanged').parent().parent().hide();
       $('#dfsa_aiprf_iac_reasonforchangeofname').parent().parent().hide();
 
    } 
};

/*
$(document).ready(function () {
    onChangeEventQ19();
$('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').on("change", onChangeEventQ19);
});
 
function onChangeEventQ19() {
    var varChangeQ19 = $('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').find("input[type='radio']:checked").val();
    if (varChangeQ19 == 1) {
       $('#dfsa_aiprf_iac_buildingnamenumberpa').parent().parent().show();
       $('#dfsa_aiprf_iac_streetnamepa').parent().parent().show();
       $('#dfsa_aiprf_iac_districtpa').parent().parent().show();
       $('#dfsa_aiprf_iac_citypa').parent().parent().show();
       $('#dfsa_aiprf_iac_postcodepoboxpa').parent().parent().show();
       $('#dfsa_countrypa').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_buildingnamenumberpa').parent().parent().hide();
       $('#dfsa_aiprf_iac_streetnamepa').parent().parent().hide();
       $('#dfsa_aiprf_iac_districtpa').parent().parent().hide();
       $('#dfsa_aiprf_iac_citypa').parent().parent().hide();
       $('#dfsa_aiprf_iac_postcodepoboxpa').parent().parent().hide();
       $('#dfsa_countrypa').parent().parent().hide();
 
    } 
};
*/

$(document).ready(function () {
    onChangeEventQ18();
$('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').on("change", onChangeEventQ18);
});
 
function onChangeEventQ18() {
    var varChangeQ18 = $('#dfsa_aiprf_iac_forhowlonghasthecandidateresid').find("input[type='radio']:checked").val();
    if (varChangeQ18 == 0) {
       $('#dfsa_aiprf_iac_fhlbuildingnamenumber').parent().parent().show();
       $('#dfsa_aiprf_iac_fhlstreetname').parent().parent().show();
       $('#dfsa_aiprf_iac_fhldistrict').parent().parent().show();
	   $('#dfsa_aiprf_iac_fhlcity').parent().parent().show();
	   $('#dfsa_aiprf_iac_fhlpostcodepobox').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_iac_fhlbuildingnamenumber').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhlstreetname').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhldistrict').parent().parent().hide();
	   $('#dfsa_aiprf_iac_fhlcity').parent().parent().hide();
       $('#dfsa_aiprf_iac_fhlpostcodepobox').parent().parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ27();
$('#dfsa_aiprf_iac_doesthecandidateholdor').on("change", onChangeEventQ27);
});
 
function onChangeEventQ27() {
    var varChangeQ27 = $('#dfsa_aiprf_iac_doesthecandidateholdor').find("input[type='radio']:checked").val();
    if (varChangeQ27 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    } 
};

$(document).ready(function () {
    onChangeEventQ22();
    $('#dfsa_aiprf_iac_pleaseselectthelicensedfunction').on("change", onChangeEventQ22);
});
 
function onChangeEventQ22() {
    var varChangeQ22 = $('#dfsa_aiprf_iac_pleaseselectthelicensedfunction').val();
    
    // Logique pour afficher ou masquer Q23
    if (varChangeQ22 === "356960003") {
       $('#dfsa_aiprf_iac_anameasitappearsinprincipal, #dfsa_aiprf_iac_bnameasitappearsinprincipal, #dfsa_aiprf_iac_cnameasitappearsinprincipal').parent().parent().show(); // Q23
    } else {
       $('#dfsa_aiprf_iac_anameasitappearsinprincipal, #dfsa_aiprf_iac_bnameasitappearsinprincipal, #dfsa_aiprf_iac_cnameasitappearsinprincipal').parent().parent().hide(); // Q23
    }
    
    // Logique pour afficher ou masquer Q24
    if (!varChangeQ22 || varChangeQ22 === "356960003") {
       $('#dfsa_aiprf_iac_seniorexecutiveofficermlf, #dfsa_aiprf_iac_financeofficermlf, #dfsa_aiprf_iac_moneylaunderingreportingofficer, #dfsa_aiprf_iac_complianceofficermlf, #dfsa_aiprf_iac_nomandatoryfunctionmlf').parent().parent().hide(); // Q24
    } else {
       $('#dfsa_aiprf_iac_seniorexecutiveofficermlf, #dfsa_aiprf_iac_financeofficermlf, #dfsa_aiprf_iac_moneylaunderingreportingofficer, #dfsa_aiprf_iac_complianceofficermlf, #dfsa_aiprf_iac_nomandatoryfunctionmlf').parent().parent().show(); // Q24
    }
    
    // Logique pour afficher ou masquer Q25
    if (varChangeQ22 === "356960000" || varChangeQ22 === "356960001") {
       $('#dfsa_aiprf_iac_willthecandidatebeanexecutive').parent().parent().show(); // Q25
    } else {
       $('#dfsa_aiprf_iac_willthecandidatebeanexecutive').parent().parent().hide(); // Q25
    }
};

$(document).ready(function() {
    $("table[data-name='title_general_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage active'><span>General Information</span><br><span class='stepnumber'>(0/1 steps completed)</span></li><li class='stage'><span>Specific Information</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.2 Education and Professional Qualifications

```javascript
$(document).ready(function() {
$("table[data-name='career_history_matrix']").before("<div class='description desc-custom' id='edu_pro_int'><p>Q93 Please complete the table below</p></div>");
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_2']").before("<div class='description desc-custom' id='edu_pro_int'><p>Q96 Please complete the table below</p></div>");
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_3']").before("<div class='description desc-custom' id='edu_pro_int'><p>Q99 Please complete the table below</p></div>");
});

$(document).ready(function() {
$("table[data-name='career_history_matrix_4']").before("<div class='description desc-custom' id='edu_pro_int'><p>Q102 Please complete the table below</p></div>");
});

$(document).ready(function () {
    onChangeEventQ92();
$('#dfsa_aiprf_epqe_doesthecandidatehaveanyhighere').on("change", onChangeEventQ92);
});
 
function onChangeEventQ92() {
    var varChangeQ92 = $('#dfsa_aiprf_epqe_doesthecandidatehaveanyhighere').find("input[type='radio']:checked").val();
    if (varChangeQ92 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ95();
$('#dfsa_aiprf_epqe_professionalqualifications').on("change", onChangeEventQ95);
});
 
function onChangeEventQ95() {
    var varChangeQ95 = $('#dfsa_aiprf_epqe_professionalqualifications').find("input[type='radio']:checked").val();
    if (varChangeQ95 == 1) {
      $("table[data-name='career_history_matrix_2']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_2']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ98();
$('#dfsa_aiprf_epqe_otherrelevantqualifications').on("change", onChangeEventQ98);
});
 
function onChangeEventQ98() {
    var varChangeQ98 = $('#dfsa_aiprf_epqe_otherrelevantqualifications').find("input[type='radio']:checked").val();
    if (varChangeQ98 == 1) {
      $("table[data-name='career_history_matrix_3']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_3']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ101();
$('#dfsa_aiprf_epqe_currentprofessionalmembership').on("change", onChangeEventQ101);
});
 
function onChangeEventQ101() {
    var varChangeQ101 = $('#dfsa_aiprf_epqe_currentprofessionalmembership').find("input[type='radio']:checked").val();
    if (varChangeQ101 == 1) {
      $("table[data-name='career_history_matrix_4']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix_4']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ104();
    $('#dfsa_aiprf_epqe_hasthecandidatepreviouslyworke').on("change", onChangeEventQ104);
});
 
function onChangeEventQ104() {
    var varChangeQ104 = $('#dfsa_aiprf_epqe_hasthecandidatepreviouslyworke').find("input[type='radio']:checked").val();
    if (varChangeQ104 == 1) {
        $('#dfsa_aiprf_epqe_overviewofdifcexperience').parent().parent().show();
        $('#dfsa_aiprf_epqe_howthecandidatewillobtainrelev').parent().parent().hide(); // Hide Q104
    } else {
        $('#dfsa_aiprf_epqe_overviewofdifcexperience').parent().parent().hide();
        $('#dfsa_aiprf_epqe_howthecandidatewillobtainrelev').parent().parent().show(); // Show Q104
    }
}

$(document).ready(function () {
    onChangeEventQ107();
    $('#dfsa_aiprf_epqe_hasthecandidatepreviouslywork').on("change", onChangeEventQ107);
});
 
function onChangeEventQ107() {
    var varChangeQ107 = $('#dfsa_aiprf_epqe_hasthecandidatepreviouslywork').find("input[type='radio']:checked").val();
    if (varChangeQ107 == 1) {
        $('#dfsa_aiprf_epqe_yearsexperiencedoesthecandidat').parent().parent().show();
        $('#dfsa_aiprf_epqe_candidateobtaintherelevant').parent().parent().hide(); // Hide Q109
    } else {
        $('#dfsa_aiprf_epqe_yearsexperiencedoesthecandidat').parent().parent().hide();
        $('#dfsa_aiprf_epqe_candidateobtaintherelevant').parent().parent().show(); // Show Q109
    }
}

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(1/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.3 Other Holdings

```javascript
$(document).ready(function() {
$("table[data-name='career_history_matrix']").before("<div class='description desc-custom' id='edu_pro_int'><p>Q117 Please complete the table below</p></div>");
});

$(document).ready(function () {
    onChangeEventQ116();
$('#dfsa_aiprf_oh_doesthecandidatecurrentlyhold').on("change", onChangeEventQ116);
});
 
function onChangeEventQ116() {
    var varChangeQ116 = $('#dfsa_aiprf_oh_doesthecandidatecurrentlyhold').find("input[type='radio']:checked").val();
    if (varChangeQ116 == 1) {
      $("table[data-name='career_history_matrix']").parent().show();
    }
    else {
       $("table[data-name='career_history_matrix']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(2/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});
```

#### 2.4 Fit and Proper

```javascript
$(document).ready(function() {

$("table[data-name='please_upload_any_relevant']").before("<div class='description desc-custom'><p>Q158 Please upload any relevant supporting documents to any disclosures made above</p></div>");

});

$(document).ready(function () {
    onChangeEventQ119();
$('#dfsa_aiprf_fpq_hasthecandidateever').on("change", onChangeEventQ119);
});
 
function onChangeEventQ119() {
    var varChangeQ119 = $('#dfsa_aiprf_fpq_hasthecandidateever').find("input[type='radio']:checked").val();
    if (varChangeQ119 == 1) {
       $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ120();
$('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').on("change", onChangeEventQ120);
});
 
function onChangeEventQ120() {
    var varChangeQ120 = $('#dfsa_aiprf_fpq_beenconvictedorfoundguiltybyany').find("input[type='radio']:checked").val();
    if (varChangeQ120 == 1) {
       $('#dfsa_aiprf_fpq_pleaseprovideadetailedexplce').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_pleaseprovideadetailedexplce').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ122();
$('#dfsa_aiprf_fpq_beenthesubjectofdisciplinary').on("change", onChangeEventQ122);
});
 
function onChangeEventQ122() {
    var varChangeQ122 = $('#dfsa_aiprf_fpq_beenthesubjectofdisciplinary').find("input[type='radio']:checked").val();
    if (varChangeQ122 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce02').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce02').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ124();
$('#dfsa_aiprf_fpq_contravenedanyprovisionoffina').on("change", onChangeEventQ124);
});
 
function onChangeEventQ124() {
    var varChangeQ124 = $('#dfsa_aiprf_fpq_contravenedanyprovisionoffina').find("input[type='radio']:checked").val();
    if (varChangeQ124 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce03').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce03').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ126();
$('#dfsa_aiprf_fpq_beenrefusedorrestrictedtheright').on("change", onChangeEventQ126);
});
 
function onChangeEventQ126() {
    var varChangeQ126 = $('#dfsa_aiprf_fpq_beenrefusedorrestrictedtheright').find("input[type='radio']:checked").val();
    if (varChangeQ126 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce04').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce04').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ128();
$('#dfsa_aiprf_fpq_beendismissedorrequestedtoresig').on("change", onChangeEventQ128);
});
 
function onChangeEventQ128() {
    var varChangeQ128 = $('#dfsa_aiprf_fpq_beendismissedorrequestedtoresig').find("input[type='radio']:checked").val();
    if (varChangeQ128 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce05').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce05').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ130();
$('#dfsa_aiprf_fpq_beenconcernedwiththemanagement').on("change", onChangeEventQ130);
});
 
function onChangeEventQ130() {
    var varChangeQ130 = $('#dfsa_aiprf_fpq_beenconcernedwiththemanagement').find("input[type='radio']:checked").val();
    if (varChangeQ130 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce06').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce06').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ132();
$('#dfsa_aiprf_fpq_beenthesubjectofanadversefind').on("change", onChangeEventQ132);
});
 
function onChangeEventQ132() {
    var varChangeQ132 = $('#dfsa_aiprf_fpq_beenthesubjectofanadversefind').find("input[type='radio']:checked").val();
    if (varChangeQ132 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce07').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce07').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ134();
$('#dfsa_aiprf_fpq_beenthesubjectanadversefind').on("change", onChangeEventQ134);
});
 
function onChangeEventQ134() {
    var varChangeQ134 = $('#dfsa_aiprf_fpq_beenthesubjectanadversefind').find("input[type='radio']:checked").val();
    if (varChangeQ134 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce08').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce08').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ136();
$('#dfsa_aiprf_fpq_beenthesubjectofanorderof').on("change", onChangeEventQ136);
});
 
function onChangeEventQ136() {
    var varChangeQ136 = $('#dfsa_aiprf_fpq_beenthesubjectofanorderof').find("input[type='radio']:checked").val();
    if (varChangeQ136 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce09').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce09').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ138();
$('#dfsa_aiprf_fpq_beenadirectororconcernedin').on("change", onChangeEventQ138);
});
 
function onChangeEventQ138() {
    var varChangeQ138 = $('#dfsa_aiprf_fpq_beenadirectororconcernedin').find("input[type='radio']:checked").val();
    if (varChangeQ138 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce10').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce10').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ140();
$('#dfsa_aiprf_fpq_beenapartnerorconcernedinthe').on("change", onChangeEventQ140);
});
 
function onChangeEventQ140() {
    var varChangeQ140 = $('#dfsa_aiprf_fpq_beenapartnerorconcernedinthe').find("input[type='radio']:checked").val();
    if (varChangeQ140 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce11').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce11').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ142();
$('#dfsa_aiprf_fpq_beenthesubjectofacomplaintin').on("change", onChangeEventQ142);
});
 
function onChangeEventQ142() {
    var varChangeQ142 = $('#dfsa_aiprf_fpq_beenthesubjectofacomplaintin').find("input[type='radio']:checked").val();
    if (varChangeQ142 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce12').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce12').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ144();
$('#dfsa_aiprf_fpq_beencensureddisciplinedcriticis').on("change", onChangeEventQ144);
});
 
function onChangeEventQ144() {
    var varChangeQ144 = $('#dfsa_aiprf_fpq_beencensureddisciplinedcriticis').find("input[type='radio']:checked").val();
    if (varChangeQ144 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce13').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce13').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ146();
$('#dfsa_aiprf_fpq_receivedawarningwhetherpubli').on("change", onChangeEventQ146);
});
 
function onChangeEventQ146() {
    var varChangeQ146 = $('#dfsa_aiprf_fpq_receivedawarningwhetherpubli').find("input[type='radio']:checked").val();
    if (varChangeQ146 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce14').parent().parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationce14').parent().parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ148();
$('#dfsa_aiprf_fpq_thesubjectofanycriminal').on("change", onChangeEventQ148);
});
 
function onChangeEventQ148() {
    var varChangeQ148 = $('#dfsa_aiprf_fpq_thesubjectofanycriminal').find("input[type='radio']:checked").val();
    if (varChangeQ148 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc01').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc01').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ150();
$('#dfsa_aiprf_fpq_thesubjectofanyproceedings').on("change", onChangeEventQ150);
});
 
function onChangeEventQ150() {
    var varChangeQ150 = $('#dfsa_aiprf_fpq_thesubjectofanyproceedings').find("input[type='radio']:checked").val();
    if (varChangeQ150 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc02').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc02').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ152();
$('#dfsa_aiprf_fpq_apartytoanycivilproceeding').on("change", onChangeEventQ152);
});
 
function onChangeEventQ152() {
    var varChangeQ152 = $('#dfsa_aiprf_fpq_apartytoanycivilproceeding').find("input[type='radio']:checked").val();
    if (varChangeQ152 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc03').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc03').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ154();
$('#dfsa_aiprf_fpq_thesubjectofanyinvestigation').on("change", onChangeEventQ154);
});
 
function onChangeEventQ154() {
    var varChangeQ154 = $('#dfsa_aiprf_fpq_thesubjectofanyinvestigation').find("input[type='radio']:checked").val();
    if (varChangeQ154 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc04').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc04').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ156();
$('#dfsa_aiprf_fpq_isthereanyotherinformation').on("change", onChangeEventQ156);
});
 
function onChangeEventQ156() {
    var varChangeQ156 = $('#dfsa_aiprf_fpq_isthereanyotherinformation').find("input[type='radio']:checked").val();
    if (varChangeQ156 == 1) {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc05').parent().parent().show();
       $("table[data-name='please_upload_any_relevant']").parent().show();
    }
    else {
       $('#dfsa_aiprf_fpq_provideadetailedexplanationcc05').parent().parent().hide();
       $("table[data-name='please_upload_any_relevant']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_specific_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage active'><span>Specific Information</span><br><span class='stepnumber'>(3/4 steps completed)</span></li><li class='stage'><span>Other Information</span></li></ol></div>");
});



```

#### 3.1 Declaration

```javascript
$(document).ready(function() {
$("table[data-name='declaration_by_the_candidate']").before("<div class='description desc-custom' id='outsourcing_int'><p>Declaration by the candidate:</p></div>");
});

$(document).ready(function () {
    onChangeEventQ164();
$('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').on("change", onChangeEventQ164);
});
 
function onChangeEventQ164() {
    var varChangeQ164 = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsigna').find("input[type='radio']:checked").val();
    if (varChangeQ164 == 1) {
      $("table[data-name='upload_a_file']").parent().show();
    }
    else {
       $("table[data-name='upload_a_file']").parent().hide();
 
    }
 
};

$(document).ready(function () {
    onChangeEventQ167();
    $('#dfsa__aiprf_fpq_pleaseselectthebasisof').on("change", onChangeEventQ167);
});
 
function onChangeEventQ167() {
    var varChangeQ167 = $('#dfsa__aiprf_fpq_pleaseselectthebasisof').val();
    if (varChangeQ167 == "356960004") {
       $('#dfsa_aiprf_d_pleaseprovidedetailsdaf').parent().parent().show();
    } else {
       $('#dfsa_aiprf_d_pleaseprovidedetailsdaf').parent().parent().hide();
    }
};

$(document).ready(function () {
    onChangeEventQ171();
$('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').on("change", onChangeEventQ171);
});
 
function onChangeEventQ171() {
    var varChangeQ171 = $('#dfsa_aiprf_d_ifnoisselectedanelectronicsig').find("input[type='radio']:checked").val();
    if (varChangeQ171 == 1) {
      $("table[data-name='upload_a_file_candidate']").parent().show();
    }
    else {
       $("table[data-name='upload_a_file_candidate']").parent().hide();
 
    }
 
};

$(document).ready(function() {
    $("table[data-name='title_other_information']").before("<div id='pathStep'><ol start='0' class='stages'><li class='stage'><span>Introduction</span><br><span class='stepnumber'>(3/3 steps completed)</span></li><li class='stage'><span>General Information</span><br><span class='stepnumber'>(1/1 steps completed)</span></li><li class='stage'><span>Specific Information</span><br><span class='stepnumber'>(4/4 steps completed)</span></li><li class='stage active'><span>Other Information</span><br><span class='stepnumber'>(0/1 steps completed)</span></li></ol></div>");
});
```

