import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンY" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "YAWN[ヨーン]" },
			effect: { ja: "このポケモンがベンチにいるなら、自分の番に1回使える。自分のバトル場の「アンノーン」1匹からダメージカウンターを1個とり、その「アンノーン」をねむりにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札の「トレーナー」を2枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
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
				cardmarket: 698481,
				tcgplayer: 606940,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698481,
				tcgplayer: 606940,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
