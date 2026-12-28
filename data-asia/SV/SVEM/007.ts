import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "モンメン",
		'zh-tw': "木棉球"
	},

	illustrator: "kurumitsu",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: {
		ja: "モンメンと ワタシラガの 綿を  混ぜて 織った 生地は 美しく  高級ブランドで 使われる。",
		'zh-tw': "將木棉球和白蓬蓬的棉花混合後編織出的布料極其精緻， 因此常被高級品牌選用。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "きまぐれこうげき",
			'zh-tw': "浮躁攻擊"
		},

		effect: {
			ja: "コインを1回投げウラなら、このワザは失敗。",
			'zh-tw': "擲1次硬幣若為反面，則這個招式失敗。"
		},

		damage: 30,
		cost: ["Psychic"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734226,
				tcgplayer: 589004,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [546]
}

export default card