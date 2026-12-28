import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "みんなを 夢中にさせちゃう この もふもふ。 そんなに 魅力的かしら？" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "フェアリーフレンド" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチに妖ポケモンがいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563144,
				tcgplayer: 605452,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [334],
}

export default card
