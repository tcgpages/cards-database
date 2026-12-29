import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ホルード" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "ショベルカーに 負けない パワーで 硬い 岩盤も 掘り進む。 トンネル工事で 大活躍。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホルビー" },

	attacks: [
		{
			name: { ja: "やまなげラッシュ" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から6枚までトラッシュする。その後、トラッシュした枚数×30ダメージ。" },
		},
		{
			name: { ja: "とびだしヘッド" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570243 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [660],
}

export default card
