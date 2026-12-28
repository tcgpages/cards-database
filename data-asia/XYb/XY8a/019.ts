import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "バニリッチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "雪山に 生息する ポケモン。 大昔 氷河期の ときに 南の 土地に 移動してきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "バニプッチ" },

	attacks: [
		{
			name: { ja: "アイスエッジ" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "こごえるかぜ" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563337 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563337 },
		},
	],
	rarity: "Common",
	dexId: [583],
}

export default card
