// Proposal generation templates and logic

const templates = {
  professional: {
    greeting: (jobInfo) => `Dear Hiring Manager,`,
    
    introduction: (jobInfo) => 
      `I am writing to express my strong interest in your project: "${jobInfo.title}". With extensive experience in the relevant field, I am confident that I can deliver exceptional results that exceed your expectations.`,
    
    understanding: (jobInfo) => {
      let text = `I have carefully reviewed your project requirements and understand that you need `;
      
      if (jobInfo.painPoints && jobInfo.painPoints.length > 0) {
        text += `${jobInfo.painPoints[0].toLowerCase()}`;
      } else if (jobInfo.description) {
        const firstSentence = jobInfo.description.split('.')[0];
        text += firstSentence.toLowerCase();
      }
      
      return text + `. I have successfully completed similar projects and possess the technical expertise required to address these specific needs.`;
    },
    
    qualifications: (jobInfo) => {
      let text = `My qualifications include:\n`;
      
      if (jobInfo.requirements && jobInfo.requirements.length > 0) {
        jobInfo.requirements.slice(0, 4).forEach(req => {
          text += `• Proven expertise in ${req}\n`;
        });
      } else {
        text += `• Extensive professional experience in this domain\n`;
        text += `• Proven track record of successful project delivery\n`;
        text += `• Strong attention to detail and quality assurance\n`;
      }
      
      return text;
    },
    
    approach: () => 
      `My approach to this project will be methodical and results-oriented. I will:\n` +
      `1. Conduct a thorough analysis of all requirements\n` +
      `2. Develop a detailed project plan with clear milestones\n` +
      `3. Maintain regular communication throughout the project lifecycle\n` +
      `4. Deliver high-quality work with comprehensive documentation\n` +
      `5. Provide post-delivery support to ensure your complete satisfaction`,
    
    closing: () => 
      `I am committed to delivering excellence and would welcome the opportunity to discuss how I can contribute to the success of your project. I am available to start immediately and can adapt to your preferred communication schedule.\n\n` +
      `Thank you for considering my proposal. I look forward to the possibility of working with you.\n\n` +
      `Best regards`
  },

  friendly: {
    greeting: (jobInfo) => `Hi there! 👋`,
    
    introduction: (jobInfo) => 
      `I came across your project "${jobInfo.title}" and I'm really excited about it! It sounds like exactly the kind of challenge I love working on, and I'd be thrilled to help bring your vision to life.`,
    
    understanding: (jobInfo) => {
      let text = `I took a good look at what you're looking for, and I totally get it - you need `;
      
      if (jobInfo.painPoints && jobInfo.painPoints.length > 0) {
        text += `${jobInfo.painPoints[0].toLowerCase()}`;
      } else if (jobInfo.description) {
        const firstSentence = jobInfo.description.split('.')[0];
        text += firstSentence.toLowerCase();
      }
      
      return text + `. I've worked on similar projects before and I'm confident I can deliver something you'll love!`;
    },
    
    qualifications: (jobInfo) => {
      let text = `Here's what I bring to the table:\n`;
      
      if (jobInfo.requirements && jobInfo.requirements.length > 0) {
        jobInfo.requirements.slice(0, 4).forEach(req => {
          text += `• Great experience with ${req}\n`;
        });
      } else {
        text += `• Lots of experience in this area\n`;
        text += `• A track record of happy clients\n`;
        text += `• Strong work ethic and attention to detail\n`;
      }
      
      return text;
    },
    
    approach: () => 
      `Here's how I like to work:\n` +
      `• I'll make sure I really understand what you need\n` +
      `• Keep you updated every step of the way\n` +
      `• Be responsive and easy to work with\n` +
      `• Deliver quality work on time\n` +
      `• Stick around to make sure everything's perfect`,
    
    closing: () => 
      `I'd love to chat more about your project and how I can help! Feel free to reach out if you have any questions or want to discuss the details.\n\n` +
      `Looking forward to potentially working together!\n\n` +
      `Cheers! 😊`
  },

  persuasive: {
    greeting: (jobInfo) => `Hello,`,
    
    introduction: (jobInfo) => 
      `Your project "${jobInfo.title}" presents an exceptional opportunity, and I am the ideal candidate to transform your vision into reality. With a proven track record of delivering outstanding results, I guarantee that choosing me will be one of the best decisions for your project's success.`,
    
    understanding: (jobInfo) => {
      let text = `I don't just understand your requirements - I've mastered them. You need `;
      
      if (jobInfo.painPoints && jobInfo.painPoints.length > 0) {
        text += `${jobInfo.painPoints[0].toLowerCase()}, and I have the exact solution.`;
      } else if (jobInfo.description) {
        const firstSentence = jobInfo.description.split('.')[0];
        text += `${firstSentence.toLowerCase()}, and I specialize in exactly this type of work.`;
      }
      
      return text + ` What sets me apart is not just my ability to meet requirements, but to exceed them consistently.`;
    },
    
    qualifications: (jobInfo) => {
      let text = `Why choose me? The results speak for themselves:\n`;
      
      if (jobInfo.requirements && jobInfo.requirements.length > 0) {
        jobInfo.requirements.slice(0, 4).forEach(req => {
          text += `• Elite-level expertise in ${req}\n`;
        });
      } else {
        text += `• Exceptional track record with 100% client satisfaction\n`;
        text += `• Advanced technical skills that ensure superior quality\n`;
        text += `• Proven ability to deliver ahead of schedule\n`;
      }
      
      text += `• Commitment to excellence that goes beyond expectations`;
      
      return text;
    },
    
    approach: () => 
      `My winning strategy for your project:\n` +
      `✓ Immediate start with zero ramp-up time\n` +
      `✓ Proactive problem-solving before issues arise\n` +
      `✓ Daily progress updates to keep you informed\n` +
      `✓ Premium quality that sets the standard\n` +
      `✓ Comprehensive support that ensures your complete peace of mind\n\n` +
      `This isn't just another project for me - it's an opportunity to demonstrate why clients choose to work with me repeatedly.`,
    
    closing: () => 
      `The question isn't whether I can deliver exceptional results - my portfolio proves that beyond doubt. The real question is: are you ready to work with someone who treats your project with the dedication it deserves?\n\n` +
      `Let's schedule a conversation to discuss how I'll make your project a success. I'm ready to start immediately.\n\n` +
      `I look forward to exceeding your expectations.`
  }
};

export const generateProposal = async (jobInfo, tone = 'professional') => {
  const template = templates[tone] || templates.professional;
  
  let proposalContent = '';
  
  // Build the proposal
  proposalContent += template.greeting(jobInfo) + '\n\n';
  proposalContent += template.introduction(jobInfo) + '\n\n';
  proposalContent += template.understanding(jobInfo) + '\n\n';
  proposalContent += template.qualifications(jobInfo) + '\n\n';
  proposalContent += template.approach(jobInfo) + '\n\n';
  proposalContent += template.closing(jobInfo);
  
  // Add budget mention if available
  if (jobInfo.budget) {
    const budgetSection = `\n\nRegarding the budget of ${jobInfo.budget}, I am confident we can work within these parameters while delivering outstanding quality.`;
    proposalContent = proposalContent.replace(
      template.closing(jobInfo),
      budgetSection + '\n\n' + template.closing(jobInfo)
    );
  }
  
  return {
    content: proposalContent,
    tone: tone,
    generatedAt: new Date().toISOString(),
    jobInfo: jobInfo
  };
};

// Optional: AI-enhanced generation (placeholder for future integration)
export const generateProposalWithAI = async (jobInfo, tone, apiKey) => {
  // This is a placeholder for AI integration (OpenAI, Claude, etc.)
  // For now, use template-based generation
  return generateProposal(jobInfo, tone);
  
  /* Future implementation example:
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a professional proposal writer. Generate a ${tone} proposal.`
        },
        {
          role: 'user',
          content: `Job: ${jobInfo.title}\nDescription: ${jobInfo.description}`
        }
      ]
    })
  });
  
  const data = await response.json();
  return {
    content: data.choices[0].message.content,
    tone: tone,
    generatedAt: new Date().toISOString(),
    jobInfo: jobInfo
  };
  */
};
