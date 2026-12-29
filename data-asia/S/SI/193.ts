import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "アブリー",
		'zh-tw': "萌虻"
	},

	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "はばたく",
			'zh-tw': "羽擊"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 0,
	regulationMark: "E",
	description: { ja: "敵が 発する オーラから つぎの 行動を 予測する。 攻撃を ひらりと かわして 反撃する。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587903,
				tcgplayer: 595753,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [742]
}

export default card