import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "お茶会ごっこピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を ため込む 性質。 ピカチュウが 群れて 暮らす 森は 落雷が 絶えず 危険だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はなびらあつめ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ山札を2枚引く。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598402,
				cardmarket: 470184,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [25],
}

export default card
