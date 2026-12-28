import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ゴンベ" },
	illustrator: "satoma",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "必死に エサを 食べているうちに 体の 毛の下に 隠していた エサのことを 忘れてしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どすどすマーチ" },
			cost: [],
			effect: { ja: "自分の山札から、にげるためのエネルギーが4個のポケモンを3枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735237 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [446],
}

export default card
