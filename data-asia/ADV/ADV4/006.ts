import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "グリーンヒール" },
			cost: ["Grass"],
		},
		{
			name: { ja: "ポイズンサークル" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分は「スラッシュダウン」を使うことができない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784208 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784208 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [254],
}

export default card
