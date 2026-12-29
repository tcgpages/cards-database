import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "シンボラー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "古代都市を 守っていた 記憶を 残しているため いつも 同じ ルートを 飛んでいるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
		},
		{
			name: { ja: "サイコダメージ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605015,
				cardmarket: 569818,
			},
		},
	],
	rarity: "None",
	dexId: [561],
}

export default card
