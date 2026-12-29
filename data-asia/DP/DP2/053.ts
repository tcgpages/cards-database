import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "エレキブルLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "エレキブル" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ショッキングテール" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手プレイヤーが、手札からエネルギーを出してポケモンに1枚つけるたび、そのポケモンにダメージカウンターを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "パルスバリア" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "場にある相手の「ポケモンのどうぐ」「スタジアム」を、すべてトラッシュ。トラッシュした場合、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699047 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 699047 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [466],
}

export default card
