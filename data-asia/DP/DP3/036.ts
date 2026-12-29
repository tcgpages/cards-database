import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "のんびりとした せいかく。 かわぞこで くちを あけて エサが とびこんでくるのを ひたすら まつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },
	level: 38,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "アクアヒーリング" },
			effect: { ja: "このポケモンがバトル場にいて、相手のバトルポケモンに水エネルギーがついているなら、自分の番に1回使える。このポケモンのダメージカウンターを3個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698804 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698804 },
		},
	],
	rarity: "Uncommon",
	dexId: [195],
}

export default card
