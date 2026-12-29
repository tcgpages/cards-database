import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "群れを 作らず １匹で 暮らす。 自分の 力を 引き出してくれる トレーナーの いうことしか 聞かない。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 40,
			cost: ["Fighting"],
		},
		{
			name: { ja: "するどいたてがみ" },
			damage: 70,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571948 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [745],
}

export default card
