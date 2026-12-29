import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "静電気が たまって パチパチする 毛玉を 大好物の 木の実と 一緒に 幹の 穴に 隠す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どっきりシール" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "次の自分の番の終わりまで、このワザを受けたポケモンの弱点は雷タイプになる。［弱点は「×2」でダメージ計算をする。］" },
		},
		{
			name: { ja: "パチッ" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563983,
				tcgplayer: 603614,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563983 },
		},
	],
	rarity: "Uncommon",
	dexId: [417],
}

export default card
