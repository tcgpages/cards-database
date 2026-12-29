import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "_のジラーチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミラクルチャージ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "まもりのオーラ" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、自分はワザによる効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613919,
				cardmarket: 570941,
			},
		},
	],
	rarity: "Promo",
	dexId: [385],
}

export default card
