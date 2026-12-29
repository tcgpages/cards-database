import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ナッシー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "おちた あたまは タマタマとして なかまを さがすため とくしゅな テレパシーを だしはじめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "エネルギーきゅうしゅう" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュのエネルギーを2枚まで、このポケモンにつける。" },
		},
		{
			name: { ja: "たまなげMAX" },
			damage: "40×",
			cost: ["Psychic"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテ×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670034,
				tcgplayer: 608276,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670034 },
		},
	],
	rarity: "Rare",
	dexId: [103],
}

export default card
