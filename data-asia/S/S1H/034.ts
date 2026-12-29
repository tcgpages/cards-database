import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ガラル マッスグマ" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "とても 好戦的な 性質。 自分より 格上の 相手にも 平気で 挑む むこうみず。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ジグザグマ" },

	attacks: [
		{
			name: { ja: "つじぎり" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568451 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [264],
}

export default card
