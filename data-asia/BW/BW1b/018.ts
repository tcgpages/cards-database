import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "デンチュラ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "電気を 帯びた 糸で ワナを 仕掛ける。 感電して 動けない 獲物を ゆっくりと いただくのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バチュル" },

	attacks: [
		{
			name: { ja: "エレキネット" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
		{
			name: { ja: "きゅうけつ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569941,
				tcgplayer: 600856,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569941,
				tcgplayer: 600856,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [596],
}

export default card
