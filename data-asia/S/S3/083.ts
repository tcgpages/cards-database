import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ムクバード" },
	illustrator: "chibi",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "森や 草原に 生息。 グループが 出くわすと なわばりを かけた 争いが はじまる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムックル" },

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568789 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [397],
}

export default card
