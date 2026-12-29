import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Water"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "トリプルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "スプラッシュジャンプ" },
			damage: 90,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570536 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [134],
}

export default card
