import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "額が あやしく 輝くとき ゴルダックは 持てる 力を １００パーセント 発揮できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },

	attacks: [
		{
			name: { ja: "ドわすれ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選ぶ。次の相手の番、このワザを受けた相手のバトルポケモンは、選ばれたワザを使えない。" },
		},
		{
			name: { ja: "アクアフォール" },
			damage: 90,
			cost: ["Water", "Water"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568425,
				tcgplayer: 601667,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568425,
				tcgplayer: 601667,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [55],
}

export default card
