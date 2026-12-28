import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヨノワール" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "弾力のある 体の 中に 行き場のない 魂を 取りこんで あの世に 連れていくと 言われる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サマヨール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "シャドーホール" },
			effect: { ja: "自分の場のポケモンにのっているダメカンを1個選び、このポケモンにのせ替える。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "いたみのつぶて" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、このポケモンにのっているダメカンと同じ数のダメカンをのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564338,
				tcgplayer: 603344,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564338 },
		},
	],
	rarity: "Rare",
	dexId: [477],
}

export default card
