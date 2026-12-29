import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },
	level: 53,

	attacks: [
		{
			name: { ja: "フラッシュ" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ガジェットボルト" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分に「ポケモンのどうぐ」がついているとき、のぞむなら、このワザのダメージを「100」にしてよい。その場合、自分の「ポケモンのどうぐ」をトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676172,
				tcgplayer: 607694,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676172 },
		},
	],
	rarity: "Holo Rare",
	dexId: [405],
}

export default card
