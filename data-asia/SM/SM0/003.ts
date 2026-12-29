import { Card } from "../../../interfaces"
import Set from "../SM0"

const card: Card = {
	set: Set,
	name: { ja: "アシマリ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "頑張り屋な 性質で 有名。 体液を 鼻で 膨らませた バルーンを 敵に ぶつける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うたう" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576608 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [728],
}

export default card
