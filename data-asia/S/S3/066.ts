import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ハッサムV" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 210,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ちぎりとる" },
			damage: 30,
			cost: ["Metal"],
			effect: { ja: "相手のバトルポケモンについている「ポケモンのどうぐ」と「特殊エネルギー」を1枚ずつ選び、トラッシュする。" },
		},
		{
			name: { ja: "スラッシュクロー" },
			damage: 140,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568772 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [212],
}

export default card
