import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "マフォクシー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "摂氏３０００度の 炎の 渦を 超能力で 操る。 敵を 渦で 包み 焼きつくす。" },
	stage: "Stage2",
	evolveFrom: { ja: "テールナー" },

	attacks: [
		{
			name: { ja: "ゆれるほのお" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "サイコストーム" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場のポケモンについているエネルギーの合計×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562953,
				tcgplayer: 602895,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562953,
				tcgplayer: 602895,
			},
		},
	],
	rarity: "Rare",
	dexId: [655],
}

export default card
