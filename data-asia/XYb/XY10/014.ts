import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ジュゴン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "体は 水の 抵抗が 少ない 流線型。 寒くなるほど 元気が 出てくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パウワウ" },

	attacks: [
		{
			name: { ja: "こごえるいき" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。ウラなら、相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "オーロラビーム" },
			damage: 100,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562956,
				tcgplayer: 602898,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562956 },
		},
	],
	rarity: "Uncommon",
	dexId: [87],
}

export default card
