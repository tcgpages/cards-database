import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "オノノクス" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "優しい 性格だが 縄張りを 荒らす 者には 容赦しない。 鉄を 切る キバで 挑みかかる。" },
	stage: "Stage2",
	evolveFrom: { ja: "オノンド" },

	attacks: [
		{
			name: { ja: "アックスラッガー" },
			damage: "60+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが無タイプなら、60ダメージを追加。" },
		},
		{
			name: { ja: "りゅうのはどう" },
			damage: 100,
			cost: ["Fighting", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569203,
				tcgplayer: 602823,
			},
		},
	],
	rarity: "None",
	dexId: [612],
}

export default card
