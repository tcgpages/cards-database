import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "マイナンと プラスルの 電気は 血液の 流れを 良くして こりを ほぐす 効果が ある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "トラッシュマイナス" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564085,
				tcgplayer: 603506,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564085 },
		},
	],
	rarity: "Common",
	dexId: [312],
}

export default card
