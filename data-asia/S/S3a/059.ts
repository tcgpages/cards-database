import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッスVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 310,
	types: ["Colorless"],
	stage: "VMAX",
	evolveFrom: { ja: "トゲキッスV" },

	attacks: [
		{
			name: { ja: "ダイグライド" },
			damage: 120,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札から好きなカードを2枚まで選び、手札に加える。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571979 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [468],
}

export default card
