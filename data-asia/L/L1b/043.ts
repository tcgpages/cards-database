import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "みぎめは みらいを ひだりめは かこを みていると みなみアメリカで つたえられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },

	attacks: [
		{
			name: { ja: "サイコウェーブ" },
			damage: "20×",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "あやしいひかり" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670036,
				tcgplayer: 608278,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670036,
				tcgplayer: 608349,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [178],
}

export default card
