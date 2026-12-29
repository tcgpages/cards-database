import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 120,
	types: ["Fairy"],

	description: { ja: "１キロ先で 針が 落ちた 音も 聞こえてしまうので 人やポケモンが 少ない 深い山奥で 暮らす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 40,
			cost: ["Fairy", "Colorless"],
		},
		{
			name: { ja: "ムーンインパクト" },
			damage: 90,
			cost: ["Fairy", "Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564724,
				tcgplayer: 596509,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [36],
}

export default card
