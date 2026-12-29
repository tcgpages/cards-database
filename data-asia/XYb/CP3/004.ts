import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "いつも一緒の 大事な ともだち。 話したいことが たくさん あるんだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "フレンドコール" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からサポートを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563119,
				tcgplayer: 605455,
			},
		},
	],
	rarity: "Common",
	dexId: [5],
}

export default card
