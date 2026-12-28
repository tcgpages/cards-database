import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "アリゲイツ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "キバは 抜けても 次から 次に 生えてくる。 いつも 口の中には ４８本の キバが そろっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワニノコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "とびこむ" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分のバトルポケモンについているエネルギーをすべて、このポケモンにつけ替える。つけ替えた場合、このポケモンをバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564903,
				tcgplayer: 599240,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [159],
}

export default card
