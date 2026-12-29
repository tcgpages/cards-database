import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",
	level: 31,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いさみあし" },
			effect: {
				ja: "対戦のスタートのとき、オモテにしたバトルポケモンがこのポケモンなら、ジャンケンで負けていても、このポケモンの持ち主が先攻になる。（相手のバトルポケモンも「いさみあし」を持っているなら、このボディーははたらかない。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ひとまね" },
			cost: [],
			effect: { ja: "自分の山札の「サポーター」を1枚トラッシュし、山札を切る。その後、トラッシュしたカードの効果を、このワザの効果として使う。" },
		},
		{
			name: { ja: "ずにのる" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "相手の残りHPが、自分の残りHPより少ないなら、このワザのダメージは「40」になる。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690621,
				tcgplayer: 608211,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690621,
				tcgplayer: 608211,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [302],
}

export default card
