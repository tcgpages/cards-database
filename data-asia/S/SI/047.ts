import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "キュウコン",
		'zh-tw': "九尾"
	},

	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "あやかしのほのお",
			'zh-tw': "靈異火焰"
		},

		damage: 70,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "頭が良くて 執念深い。 ふざけて しっぽを つかむと １０００年 たたられるという。" },
	evolveFrom: { ja: "ロコン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587757,
				tcgplayer: 595574,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595575 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [38]
}

export default card