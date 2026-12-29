import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "危険が 迫ると 耳を 持ち上げ １０トン トラックを ひねりつぶす サイコパワーを 解放する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャスパー" },

	attacks: [
		{
			name: { ja: "みみであやつる" },
			cost: ["Psychic"],
			effect: { ja: "相手の場のポケモンにのっているダメカンを好きなだけ選び、相手の場のポケモンに好きなようにのせ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "60+",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564341,
				tcgplayer: 603377,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564341 },
		},
	],
	rarity: "Rare",
	dexId: [678],
}

export default card
