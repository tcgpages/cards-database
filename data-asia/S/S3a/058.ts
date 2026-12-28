import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッスV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 200,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "しろきかぜ" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが進化ポケモンなら、70ダメージ追加。" },
		},
		{
			name: { ja: "スピードウイング" },
			damage: 130,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571977 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [468],
}

export default card
