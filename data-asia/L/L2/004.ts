import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "キレイハナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "ときおり キレイハナが あつまって おどるような しぐさを みせる。 たいようをよぶ ぎしき といわれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ハッスルステップ" },
			effect: { ja: "自分の番に1回使える。自分のポケモン全員のHPを、それぞれ「10」ずつ回復する。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "おどりあかす" },
			damage: "30×",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669001,
				tcgplayer: 608798,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669001 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669001 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669001 },
		},
	],
	rarity: "Holo Rare",
	dexId: [182],
}

export default card
