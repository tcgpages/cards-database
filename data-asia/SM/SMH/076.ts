import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ディグダ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "金色の 髭は センサー機能を 持っている。 穴から だして 周りの 様子を うかがっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイアンヘッド" },
			damage: "10×",
			cost: [],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564954,
				tcgplayer: 599292,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [50],
}

export default card
