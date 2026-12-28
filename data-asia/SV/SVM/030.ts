import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "En Morikura",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "長い 耳は 優れた センサー。 水の中の 音を 聞き分けて なにが 動いているのか わかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "バブルドレイン" },
			damage: 50,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "100×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801257,
				tcgplayer: 630184,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [184],
}

export default card
