import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "バンギラス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 160,
	types: ["Darkness"],
	stage: "Stage2",
	evolveFrom: { ja: "サナギラス" },

	attacks: [
		{
			name: { ja: "あくのおたけび" },
			cost: ["Darkness"],
			effect: { ja: "悪ポケモン以外のおたがいのポケモン全員に、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "パワークロー" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
		{
			name: { ja: "メガトンテール" },
			damage: 120,
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669046,
				tcgplayer: 608838,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669046 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669046 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669046 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [248],
	suffix: "Prime",
}

export default card
