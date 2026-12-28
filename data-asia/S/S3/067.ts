import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ハッサムVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Metal"],
	stage: "VMAX",
	evolveFrom: { ja: "ハッサムV" },

	attacks: [
		{
			name: { ja: "ハードシザー" },
			damage: 90,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "ダイスチル" },
			damage: 190,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568773 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [212],
}

export default card
