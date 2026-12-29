import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ボルトロス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "尻尾の トゲから 電撃を 撃ち出す。 イッシュ地方の 空を 飛び回り 雷を 落とす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "らくらいパンチ" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンに「ポケモンのどうぐ」がついているなら、30ダメージを追加。" },
		},
		{
			name: { ja: "いなずまなげ" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「いなずまなげ」が使えない。" },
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
				cardmarket: 564086,
				tcgplayer: 603531,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564086 },
		},
	],
	rarity: "Uncommon",
	dexId: [642],
}

export default card
