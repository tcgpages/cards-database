import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "みずかきのついた ながい てあしを つかい ぜんりょくで およぎだすと なぜか ひたいが ひかりかがやく。" },
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "うるおい" },
			effect: { ja: "手札の水エネルギーをこのポケモンに1枚つけるたび、このポケモンのHPを「20」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "パワフルスプラッシュ" },
			damage: "30+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のポケモンについている水エネルギーの合計×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668801,
				tcgplayer: 608392,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668801 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668801 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668801 },
		},
	],
	rarity: "Rare",
	dexId: [55],
}

export default card
