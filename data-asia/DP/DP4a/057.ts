import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "つきの ひかりが イーブイの いでんしを へんかさせた。 やみに ひそみ えものを まつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ムーンライトヴェール" },
			effect: { ja: "自分の場の「イーブイから進化するポケモン」全員のにげるエネルギーと弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 50,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698717,
				tcgplayer: 606802,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698717,
				tcgplayer: 606802,
			},
		},
	],
	rarity: "Rare",
	dexId: [197],
}

export default card
