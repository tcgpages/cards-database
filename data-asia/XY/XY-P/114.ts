import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "フライゴンEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "すなのうたごえ" },
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える（バトル場に出すポケモンは相手が選ぶ）。この特性は、このポケモンがバトル場にいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "スパイラルブーン" },
			damage: "80+",
			cost: ["Grass", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602019,
				cardmarket: 553289,
			},
		},
	],
	rarity: "Promo",
	dexId: [330],
}

export default card
