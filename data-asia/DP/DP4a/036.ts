import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンH" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 12,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "HEAL[ヒール]" },
			effect: { ja: "自分のベンチに、このポケモンとアンノーン「E」「A」「L」がいるなら、自分の番に1回使える。自分のバトルポケモン1匹の特殊状態を、すべて回復させる。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "自分の手札を1枚トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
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
				cardmarket: 698696,
				tcgplayer: 606805,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698696,
				tcgplayer: 606805,
			},
		},
	],
	rarity: "Rare",
	dexId: [201],
}

export default card
