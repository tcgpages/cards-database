import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンL" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 18,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "LINK[リンク]" },
			effect: { ja: "このポケモンは、おたがいの「アンノーン」全員のワザを使える（ワザエネルギーが、このポケモンについていないなら、使えない）。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Psychic", "Colorless"],
			effect: {
				ja: "自分または相手のトラッシュのどちらかを選ぶ。その中から、カードを2枚まで選び、相手プレイヤーに見せる。その後、選んだカードを好きな順番にして、持ち主の山札の上にもどす。",
			},
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698624,
				tcgplayer: 606873,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698624,
				tcgplayer: 606873,
			},
		},
	],
	rarity: "Common",
	dexId: [201],
}

export default card
