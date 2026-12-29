import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ユキノオー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "万年雪が 積もる 山脈で 静かに 暮らす。 ブリザードを 発生させて 姿を 隠す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキカブリ" },

	attacks: [
		{
			name: { ja: "アイスエイジ" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが竜タイプなら、そのポケモンをマヒにする。" },
		},
		{
			name: { ja: "こおりのいぶき" },
			damage: 110,
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563405,
				tcgplayer: 604060,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563405 },
		},
	],
	rarity: "Uncommon",
	dexId: [460],
}

export default card
