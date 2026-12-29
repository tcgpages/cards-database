import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "つよすぎる のうりょくを もつため ふかい うみのそこで しずかに ときを すごすと つたえられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "エアロブラスト" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608586,
				cardmarket: 566184,
			},
		},
	],
	rarity: "Promo",
	dexId: [249],
}

export default card
