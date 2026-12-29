import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "せなかの カラは くずれやすいが ときどき たいないを めぐっている こうねつの ほのおが ふきだす。" },
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ようがんりゅう" },
			damage: "60+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを好きなだけトラッシュ。トラッシュした炎エネルギーの枚数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669008,
				tcgplayer: 608805,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 669008 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669008 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669008 },
		},
	],
	rarity: "Holo Rare",
	dexId: [219],
}

export default card
