import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "キモリ" },
	illustrator: "Alex Braun",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "垂直の 壁も すいすい 登る。 尻尾で 湿度を 感じ 明日の 天気を 当てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かくれる" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "いあいぎり" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735171 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [252],
}

export default card
