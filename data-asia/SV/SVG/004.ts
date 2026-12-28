import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "切れ味 鋭い カマを 使って 草むらを 切り進む。 あまりに 速い 動きで 目が 追いつかない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アシストスラッシュ" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュから「基本草エネルギー」を1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "スライスブレード" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744967,
				tcgplayer: 589056,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [123],
}

export default card
