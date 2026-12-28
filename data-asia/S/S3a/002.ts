import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "天敵に 見つからないように 葉っぱの 裏や 枝の すきまに 隠れて 進化の ときを 待つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },

	attacks: [
		{
			name: { ja: "だっぴ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571945 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [14],
}

export default card
