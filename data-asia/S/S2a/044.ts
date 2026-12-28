import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ホルード" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "ショベルカーに 負けない パワーで 硬い 岩盤も 掘り進む。 トンネル工事で 大活躍。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホルビー" },

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 140,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570317 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [660],
}

export default card
